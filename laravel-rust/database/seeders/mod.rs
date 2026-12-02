use laravel::db::seeder;

use crate::models::{Comment, Todo};

#[seeder(default, without_events)]
pub async fn database() -> laravel::Result<()> {
    Todo::factory().completed().count(15).create().await?;
    let todos = Todo::factory().count(30).create().await?;

    for todo in todos.iter().take(3) {
        Comment::factory().count(25).for_(Comment::todo, todo).create().await?;
    }

    Ok(())
}
