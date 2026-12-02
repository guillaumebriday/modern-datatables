use app::models::{Comment, Todo};
use laravel::testing::prelude::*;

#[laravel::test]
async fn comments_are_loaded_newest_first_and_paginated(app: Application) -> laravel::Result<()> {
    let todo = Todo::factory().create().await?;
    let comments = Comment::factory().count(12).for_(Comment::todo, &todo).create().await?;

    app.get(format!("/todos/{}/edit", todo.id))
        .await
        .assert_inertia()
        .equals("comments_count", 12)
        .has_count("comments.data", 10)
        .equals("comments.data.0.id", comments.last().unwrap().id);

    Ok(())
}

#[laravel::test]
async fn a_comment_can_be_added(app: Application) -> laravel::Result<()> {
    let todo = Todo::factory().create().await?;

    app.post(format!("/todos/{}/comments", todo.id))
        .form([("description", "Looks good")])
        .await
        .assert_redirect();

    app.assert_database_has("comments", json!({ "todo_id": todo.id, "description": "Looks good" }))
        .await;

    app.post(format!("/todos/{}/comments", todo.id))
        .form([("description", "")])
        .await
        .assert_invalid(&["description"]);

    Ok(())
}

#[laravel::test]
async fn a_comment_can_be_deleted(app: Application) -> laravel::Result<()> {
    let comment = Comment::factory().create().await?;

    app.delete(format!("/comments/{}", comment.id)).await.assert_redirect();

    app.assert_model_missing(&comment).await;

    Ok(())
}
