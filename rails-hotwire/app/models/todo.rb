# frozen_string_literal: true

class Todo < ApplicationRecord
  include Sortable

  PRIORITIES = %w[low medium high].freeze
  CATEGORIES = %w[work personal shopping other].freeze

  after_update_commit { broadcast_replace_to 'todos', partial: 'todos/todo', locals: { todo: self } }

  has_many :comments, dependent: :destroy

  validates :description,
            uniqueness: true,
            presence: true
  validates :priority, inclusion: { in: PRIORITIES }
  validates :category, inclusion: { in: CATEGORIES }

  scope :order_by_created_at, ->(direction = :asc) { order(created_at: direction) }
  scope :order_by_description, ->(direction = :asc) { order(description: direction) }
  scope :order_by_completed, ->(direction = :asc) { order(completed: direction) }
  scope :order_by_priority, ->(direction = :asc) { order(priority: direction) }
  scope :order_by_category, ->(direction = :asc) { order(category: direction) }
  scope :by_description, ->(description) {
    return if description.blank?

    where(arel_table[:description].matches("%#{description}%"))
  }

  scope :by_completed, ->(completed) {
    return if completed.nil?

    where(completed: completed)
  }

  scope :by_priority, ->(priority) {
    return if priority.blank? || PRIORITIES.exclude?(priority)

    where(priority: priority)
  }

  scope :by_categories, ->(categories) {
    values = Array(categories).compact_blank & CATEGORIES

    return if values.empty?

    where(category: values)
  }
end
