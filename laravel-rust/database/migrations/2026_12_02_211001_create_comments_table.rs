use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("comments", |table| {
            table.id();
            table.foreign_id("todo_id").constrained().cascade_on_delete();
            table.text("description");
            table.timestamps();
        })
        .await
}
