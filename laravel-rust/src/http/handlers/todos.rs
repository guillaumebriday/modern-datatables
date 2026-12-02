use laravel::db::Builder;
use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;
use serde::{Deserialize, Serialize};

use crate::models::{Comment, Todo};

const PER_PAGE: u64 = 20;
const COMMENTS_PER_PAGE: u64 = 10;

#[derive(Clone, Copy, Default, Deserialize, Serialize, Enum)]
pub enum Sort {
    #[serde(rename = "description")]
    Description,
    #[serde(rename = "-description")]
    DescriptionDesc,
    #[serde(rename = "completed")]
    Completed,
    #[serde(rename = "-completed")]
    CompletedDesc,
    #[serde(rename = "created_at")]
    CreatedAt,
    #[default]
    #[serde(rename = "-created_at")]
    CreatedAtDesc,
}

impl Sort {
    fn apply(self, query: Builder<Todo>) -> Builder<Todo> {
        match self {
            Sort::Description => query.order_by(Todo::description),
            Sort::DescriptionDesc => query.order_by(Todo::description.desc()),
            Sort::Completed => query.order_by(Todo::completed),
            Sort::CompletedDesc => query.order_by(Todo::completed.desc()),
            Sort::CreatedAt => query.order_by(Todo::created_at),
            Sort::CreatedAtDesc => query.order_by(Todo::created_at.desc()),
        }
    }
}

#[laravel::query]
#[derive(Serialize)]
pub struct TodoFilters {
    #[validate(max_length(255))]
    pub description: Option<String>,
    pub completed: Option<bool>,
    #[default]
    pub sort: Sort,
}

#[derive(Serialize)]
pub struct TodoCounts {
    all: u64,
    completed: u64,
    in_progress: u64,
}

#[laravel::input(fills = Todo)]
#[validate(anyone)]
pub struct NewTodo {
    #[validate(required, max_length(255), unique(Todo::description))]
    pub description: String,
    #[serde(default)]
    pub completed: bool,
}

#[laravel::input(fills = Todo)]
#[validate(anyone)]
pub struct EditTodo {
    #[validate(required, max_length(255), unique(Todo::description, ignore = route("todo")))]
    pub description: String,
    #[serde(default)]
    pub completed: bool,
}

pub async fn index(Query(filters): Query<TodoFilters>) -> laravel::Result<Page> {
    let query = Todo::query()
        .filter(
            filters
                .description
                .as_deref()
                .map(|description| Todo::description.contains(description)),
        )
        .filter(filters.completed.map(Todo::is_completed));

    let todos = filters
        .sort
        .apply(query)
        .order_by(Todo::id.desc())
        .paginate(PER_PAGE)
        .await?
        .on_each_side(1)
        .appends(&filters);

    let counts = counts().await?;

    Ok(inertia::render("Todos/Index", props! { todos, filters, counts }))
}

pub async fn create() -> Page {
    inertia::render("Todos/Create", ())
}

pub async fn store(Valid(input): Valid<NewTodo>) -> laravel::Result<Redirect> {
    create!(Todo { ..input }).await?;

    Ok(redirect!(index))
}

pub async fn edit(todo: Todo) -> laravel::Result<Page> {
    let todo_id = todo.id;
    let comments_count = Comment::query().filter(Comment::todo_id.eq(todo_id)).count().await?;

    Ok(inertia::render(
        "Todos/Edit",
        props! {
            todo,
            comments_count,
            comments => inertia::scroll_with(async move || {
                Comment::query()
                    .filter(Comment::todo_id.eq(todo_id))
                    .order_by(Comment::id.desc())
                    .cursor_paginate(COMMENTS_PER_PAGE)
                    .await
            }),
        },
    ))
}

pub async fn update(mut todo: Todo, Valid(input): Valid<EditTodo>) -> laravel::Result<Redirect> {
    update!(todo { ..input }).await?;

    Ok(redirect!(index))
}

async fn counts() -> laravel::Result<TodoCounts> {
    let (all, completed) = tokio::try_join!(
        Todo::query().count(),
        Todo::query().filter(Todo::is_completed(true)).count(),
    )?;

    Ok(TodoCounts {
        all,
        completed,
        in_progress: all - completed,
    })
}
