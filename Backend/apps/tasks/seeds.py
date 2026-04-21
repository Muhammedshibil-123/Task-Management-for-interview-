from datetime import timedelta

from django.utils import timezone

from .models import Task

DEFAULT_TASKS = [
    {
        "title": "Finalize intern onboarding checklist",
        "description": "Review the onboarding steps and confirm every handoff item is ready for the next cohort.",
        "status": Task.Status.TODO,
        "offset_days": 3,
    },
    {
        "title": "QA the responsive dashboard states",
        "description": "Check the empty, loading, and dense-data layouts on tablet and mobile breakpoints.",
        "status": Task.Status.IN_PROGRESS,
        "offset_days": 1,
    },
    {
        "title": "Ship release notes draft",
        "description": "Collect product updates, confirm stakeholder copy, and prepare the final release notes draft.",
        "status": Task.Status.COMPLETED,
        "offset_days": -3,
    },
    {
        "title": "Refine backlog estimation template",
        "description": "Update the planning template so engineering and design can score complexity faster during triage.",
        "status": Task.Status.TODO,
        "offset_days": -2,
    },
    {
        "title": "Prepare stakeholder demo script",
        "description": "Outline the key product flows, product narrative, and speaker handoff for the Friday demo.",
        "status": Task.Status.IN_PROGRESS,
        "offset_days": 6,
    },
    {
        "title": "Archive completed sprint notes",
        "description": "Move final notes, decisions, and outcomes from the current sprint into the shared archive.",
        "status": Task.Status.COMPLETED,
        "offset_days": -6,
    },
    {
        "title": "Design next quarter roadmap review",
        "description": "Build the roadmap review agenda with milestones, risks, dependencies, and open decisions.",
        "status": Task.Status.TODO,
        "offset_days": 9,
    },
    {
        "title": "Sync metrics before standup",
        "description": "Refresh the board metrics and make sure the sprint summary numbers match the latest tracker data.",
        "status": Task.Status.IN_PROGRESS,
        "offset_days": 0,
    },
]


def create_default_tasks_for_user(user) -> None:
    if user.tasks.exists():
        return

    today = timezone.localdate()
    task_objects = [
        Task(
            owner=user,
            title=task["title"],
            description=task["description"],
            status=task["status"],
            due_date=today + timedelta(days=task["offset_days"]),
        )
        for task in DEFAULT_TASKS
    ]
    Task.objects.bulk_create(task_objects)
