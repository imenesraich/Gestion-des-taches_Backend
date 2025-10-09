from django.test import TestCase
from django.contrib.auth import get_user_model
from datetime import date, timedelta
from .models import category, Task
from rest_framework.test import APITestCase, APIClient
from rest_framework import status
from django.urls import reverse,resolve
from tasks import views
import datetime
User = get_user_model()

class TaskModelTest(TestCase):
    def setUp(self):
        # Create a test user
        self.user = User.objects.create_user(
            username="testuser",
            password="password123"
        )
        # Create a category
        self.cat = category.objects.create(name="Work")

    def test_category_str(self):
        self.assertEqual(str(self.cat), "Work")

    def test_create_task(self):
        task = Task.objects.create(
            title="Test Task",
            description="This is a test task",
            status=Task.Status.A_FAIRE,
            priorite="Moyenne",
            due_date=date.today() + timedelta(days=7),
            user=self.user,
        )
        self.assertEqual(str(task), "Test Task")
        self.assertEqual(task.status, "A faire")
        self.assertEqual(task.priorite, "Moyenne")

    def test_taskobjects_manager(self):
        # Task with A_FAIRE
        task1 = Task.objects.create(
            title="Task A Faire",
            description="Pending task",
            status=Task.Status.A_FAIRE,
            priorite="Moyenne",
            due_date=date.today() + timedelta(days=7),
            user=self.user,
        )
        # Task with EN_COURS
        task2 = Task.objects.create(
            title="Task En Cours",
            description="Ongoing task",
            status=Task.Status.EN_COURS,
            priorite="Haute",
            due_date=date.today() + timedelta(days=5),
            user=self.user,
        )
        # Check custom manager
        afaire_tasks = Task.Taskobjects.all()
        self.assertIn(task1, afaire_tasks)
        self.assertNotIn(task2, afaire_tasks)

    def test_ordering_by_created_at(self):
        task1 = Task.objects.create(
            title="Old Task",
            description="Created first",
            status=Task.Status.A_FAIRE,
            priorite="Basse",
            due_date=date.today() + timedelta(days=3),
            user=self.user,
        )
        task2 = Task.objects.create(
            title="New Task",
            description="Created later",
            status=Task.Status.EN_COURS,
            priorite="Haute",
            due_date=date.today() + timedelta(days=4),
            user=self.user,
        )
        tasks = Task.objects.all()
        self.assertEqual(tasks[0], task2)  # latest should come first
User = get_user_model()


class URLTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.user = User.objects.create_user(
            username="testuser", password="12345", email="test@example.com"
        )

    def test_admin_url(self):
        response = self.client.get("/admin/")
        self.assertIn(response.status_code, [200, 302])  # 302 → redirects to login

    def test_login_url(self):
        url = reverse("api_token_auth")
        response = self.client.post(url, {"username": "testuser", "password": "12345"})
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn("token", response.json())

    def test_register_url(self):
        url = reverse("register")
        response = self.client.post(
            url,
            {"username": "newuser", "password": "newpass123", "email": "new@example.com"},
        )
        self.assertIn(response.status_code, [200, 201, 400])
        # 200/201 if success, 400 if validation fails

    def test_logout_url(self):
        # login with token first
        token = self.client.post(
            reverse("api_token_auth"), {"username": "testuser", "password": "12345"}
        ).data["token"]

        self.client.credentials(HTTP_AUTHORIZATION="Token " + token)
        response = self.client.post("/api/logout/")
        self.assertIn(response.status_code, [200, 204])

    def test_users_endpoint_exists(self):
        response = self.client.get("/users/")
        self.assertIn(response.status_code, [200,401, 403])  # auth may be required

    def test_tasks_endpoint_exists(self):
        response = self.client.get("/tasks/")
        self.assertIn(response.status_code, [200,401, 403])

    def test_groups_endpoint_exists(self):
        response = self.client.get("/groups/")
        self.assertIn(response.status_code, [200,401, 403])

    def test_users_url_resolves_correct_view(self):
        resolver = resolve("/users/")
        self.assertEqual(resolver.func.cls, views.UserViewSet)

    def test_tasks_url_resolves_correct_view(self):
        resolver = resolve("/tasks/")
        self.assertEqual(resolver.func.cls, views.TaskViewSet)

    def test_groups_url_resolves_correct_view(self):
        resolver = resolve("/groups/")
        self.assertEqual(resolver.func.cls, views.GroupViewSet)

class TaskViewSetTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.user = User.objects.create_user(
            username="tester", password="pass123", email="tester@example.com"
        )
        self.client.force_authenticate(user=self.user)

    def test_list_tasks_returns_user_tasks(self):
        # Create two tasks for self.user
        task1 = Task.objects.create(
            title="Task 1",
            description="desc",
            due_date=datetime.date.today(),
            user=self.user,
        )
        task2 = Task.objects.create(
            title="Task 2",
            description="desc",
            due_date=datetime.date.today(),
            user=self.user,
        )

        response = self.client.get("/tasks/")

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.json()), 2)
        self.assertEqual(response.json()[0]["title"], "Task 2")
        self.assertEqual(response.json()[1]["title"], "Task 1")


    def test_create_task(self):
        data = {
            "title": "New Task",
            "description": "Important work",
            "due_date": "2025-12-31",
            "status": "A faire",
            "priorite": "Moyenne",
            "user": self.user.id,
        }
        response = self.client.post("/tasks/", data)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Task.objects.count(), 1)
        self.assertEqual(Task.objects.first().title, "New Task")
# the endpoint is open (200),

# requires login but you’re not logged in (401),

# requires permission you don’t have (403).