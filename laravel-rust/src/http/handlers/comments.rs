use laravel::model::create;
use laravel::prelude::*;

use crate::models::{Comment, Todo};

#[laravel::input(fills = Comment)]
#[validate(anyone)]
pub struct NewComment {
    #[validate(required, max_length(10000))]
    pub description: String,
}

pub async fn store(todo: Todo, Valid(input): Valid<NewComment>) -> laravel::Result<Redirect> {
    create!(Comment { todo: &todo, ..input }).await?;

    Ok(Redirect::back())
}

pub async fn destroy(comment: Comment) -> laravel::Result<Redirect> {
    comment.delete().await?;

    Ok(Redirect::back())
}
