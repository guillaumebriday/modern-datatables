# frozen_string_literal: true

class AddPriorityAndCategoryToTodos < ActiveRecord::Migration[8.0]
  def change
    add_column :todos, :priority, :string, default: 'medium', null: false
    add_column :todos, :category, :string, default: 'other', null: false

    add_index :todos, :priority
    add_index :todos, :category
  end
end
