use laravel::db::Condition;
use laravel::model::{Faker, HasMany, IntoCreate, create, factory, model};
use laravel::time::Timestamp;

use crate::models::Comment;

#[model]
pub struct Todo {
    pub id: i64,
    pub description: String,
    #[default]
    pub completed: bool,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[has_many]
    pub comments: HasMany<Comment>,
}

impl Todo {
    pub fn is_completed(completed: bool) -> Condition {
        Todo::completed.eq(completed)
    }
}

#[factory(Todo)]
pub struct TodoFactory;

impl TodoFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<Todo> {
        create!(Todo {
            description: fake.unique().slug().replace('-', " "),
        })
    }

    pub fn completed(self) -> Self {
        self.state(|todo, _| todo.completed(true))
    }
}
