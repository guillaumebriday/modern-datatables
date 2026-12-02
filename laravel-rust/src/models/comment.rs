use laravel::model::{BelongsTo, Faker, IntoCreate, create, factory, model};
use laravel::time::Timestamp;

use crate::models::Todo;

#[model]
pub struct Comment {
    pub id: i64,
    pub todo_id: i64,
    pub description: String,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[belongs_to]
    pub todo: BelongsTo<Todo>,
}

#[factory(Comment)]
pub struct CommentFactory;

impl CommentFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<Comment> {
        create!(Comment {
            todo: Todo::factory(),
            description: fake.paragraph(),
        })
    }
}
