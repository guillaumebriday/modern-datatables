use laravel::prelude::*;

use crate::http::handlers::{comments, todo_completions, todos};

pub fn routes(route: &mut Router) {
    route.redirect("/", "/todos");

    route.get("/todos", todos::index);
    route.get("/todos/create", todos::create);
    route.post("/todos", todos::store);
    route.get("/todos/{todo}/edit", todos::edit);
    route.put("/todos/{todo}", todos::update);

    route.post("/todos/{todo}/completion", todo_completions::store);
    route.delete("/todos/{todo}/completion", todo_completions::destroy);

    route.post("/todos/{todo}/comments", comments::store);
    route.delete("/comments/{comment}", comments::destroy);

    route.fallback(async || laravel::abort(404));
}
