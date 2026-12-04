# frozen_string_literal: true

require 'test_helper'

class TodoTest < ActiveSupport::TestCase
  test 'uses default priority and category' do
    todo = Todo.new

    assert_equal 'medium', todo.priority
    assert_equal 'other', todo.category
  end

  test 'validates priority and category against supported values' do
    todo = Todo.new(description: 'Invalid filters', priority: 'urgent', category: 'unknown')

    assert_not todo.valid?
    assert_includes todo.errors[:priority], 'is not included in the list'
    assert_includes todo.errors[:category], 'is not included in the list'
  end

  test 'filters by priority and several categories' do
    results = Todo.by_priority('high').by_categories(%w[work personal])

    assert_equal [todos(:high_work), todos(:high_personal)].to_set, results.to_set
  end

  test 'category values use OR while separate filters use AND' do
    category_results = Todo.by_categories(%w[work shopping])
    combined_results = category_results.by_completed(false)

    assert_equal [todos(:high_work), todos(:low_shopping)].to_set, category_results.to_set
    assert_equal [todos(:low_shopping)], combined_results.to_a
  end

  test 'blank and unsupported filter values are ignored' do
    expected = Todo.all.to_set

    assert_equal expected, Todo.by_priority('').by_categories(['']).to_set
    assert_equal expected, Todo.by_priority('urgent').by_categories(['unknown']).to_set
  end
end
