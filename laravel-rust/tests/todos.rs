use app::models::Todo;
use laravel::model::create;
use laravel::testing::prelude::*;

#[laravel::test]
async fn the_root_redirects_to_todos(app: Application) {
    app.get("/").await.assert_redirect_to("/todos");
}

#[laravel::test]
async fn todos_are_listed_with_counts(app: Application) -> laravel::Result<()> {
    Todo::factory().count(2).create().await?;
    Todo::factory().completed().create().await?;

    app.get("/todos")
        .await
        .assert_inertia()
        .component("Todos/Index")
        .has_count("todos.data", 3)
        .equals("counts.all", 3)
        .equals("counts.completed", 1)
        .equals("counts.in_progress", 2)
        .equals("filters.sort", "-created_at");

    Ok(())
}

#[laravel::test]
async fn todos_can_be_searched_filtered_and_sorted(app: Application) -> laravel::Result<()> {
    create!(Todo {
        description: "Buy milk"
    })
    .await?;
    create!(Todo {
        description: "Buy bread",
        completed: true
    })
    .await?;
    create!(Todo {
        description: "Walk the dog"
    })
    .await?;

    app.get("/todos?description=buy&sort=description")
        .await
        .assert_inertia()
        .has_count("todos.data", 2)
        .equals("todos.data.0.description", "Buy bread")
        .equals("todos.data.1.description", "Buy milk");

    app.get("/todos?completed=false&sort=-description")
        .await
        .assert_inertia()
        .has_count("todos.data", 2)
        .equals("todos.data.0.description", "Walk the dog");

    app.get("/todos?sort=bogus")
        .await
        .assert_inertia()
        .equals("filters.sort", "-created_at");

    Ok(())
}

#[laravel::test]
async fn todos_are_paginated(app: Application) -> laravel::Result<()> {
    Todo::factory().count(25).create().await?;

    app.get("/todos?page=2&completed=false")
        .await
        .assert_inertia()
        .has_count("todos.data", 5)
        .equals("todos.current_page", 2)
        .equals("todos.total", 25)
        .satisfies("todos.prev_page_url", |url: String| url.contains("completed=false"));

    Ok(())
}

#[laravel::test]
async fn a_todo_can_be_created(app: Application) {
    app.get("/todos/create")
        .await
        .assert_inertia()
        .component("Todos/Create");

    app.post("/todos")
        .form([("description", "Write tests"), ("completed", "true")])
        .await
        .assert_redirect_to("/todos");

    app.assert_database_has("todos", json!({ "description": "Write tests", "completed": true }))
        .await;
}

#[laravel::test]
async fn a_todo_requires_a_unique_description(app: Application) -> laravel::Result<()> {
    create!(Todo { description: "Taken" }).await?;

    app.post("/todos")
        .form([("description", "")])
        .await
        .assert_invalid(&["description"]);
    app.post("/todos")
        .form([("description", "Taken")])
        .await
        .assert_invalid(&["description"]);

    app.assert_database_count("todos", 1).await;

    Ok(())
}

#[laravel::test]
async fn a_todo_can_be_updated(app: Application) -> laravel::Result<()> {
    let todo = Todo::factory().completed().create().await?;

    app.get(format!("/todos/{}/edit", todo.id))
        .await
        .assert_inertia()
        .component("Todos/Edit")
        .equals("todo.id", todo.id)
        .equals("comments_count", 0);

    app.put(format!("/todos/{}", todo.id))
        .form([("description", todo.description.as_str())])
        .await
        .assert_redirect_to("/todos");

    let todo = Todo::find_or_fail(todo.id).await?;
    assert!(!todo.completed);

    Ok(())
}

#[laravel::test]
async fn a_todo_can_be_completed_and_reopened(app: Application) -> laravel::Result<()> {
    let todo = Todo::factory().create().await?;

    app.post(format!("/todos/{}/completion", todo.id))
        .await
        .assert_redirect();
    assert!(Todo::find_or_fail(todo.id).await?.completed);

    app.delete(format!("/todos/{}/completion", todo.id))
        .await
        .assert_redirect();
    assert!(!Todo::find_or_fail(todo.id).await?.completed);

    Ok(())
}
