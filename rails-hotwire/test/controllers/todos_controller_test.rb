# frozen_string_literal: true

require 'test_helper'
require 'uri'

class TodosControllerTest < ActionDispatch::IntegrationTest
  test 'filters visible rows by priority and categories' do
    get todos_path, params: { priority: 'high', categories: %w[work] }

    assert_response :success
    assert_select "turbo-frame#todo_#{todos(:high_work).id}"
    assert_select "turbo-frame#todo_#{todos(:high_personal).id}", count: 0
    assert_select "turbo-frame#todo_#{todos(:low_shopping).id}", count: 0
  end

  test 'combines search, priority, categories, and completion filters' do
    get todos_path, params: {
      description: 'dentist',
      priority: 'high',
      categories: %w[work personal],
      completed: 'false'
    }

    assert_response :success
    assert_select "turbo-frame#todo_#{todos(:high_personal).id}"
    assert_select 'turbo-frame[id^="todo_"]', count: 1
  end

  test 'renders selected controls and retains filters in links' do
    get todos_path, params: {
      description: 'dentist',
      priority: 'high',
      categories: %w[work personal],
      completed: 'false',
      sort: 'category',
      per_page: '20'
    }

    assert_response :success
    assert_select "input[name='completed'][value='false']"
    assert_select "input[name='sort'][value='category']"
    assert_select "input[name='per_page'][value='20']"
    assert_select "select[name='priority'] option[value='high'][selected]"
    assert_select "select[name='categories[]'] option[selected]", count: 2

    completed_tab = css_select('a').find { |link| link.text.include?('Completed') }
    sort_link = css_select('a').find { |link| link.text.include?('Category') }

    expected_filters = {
      'description' => 'dentist',
      'priority' => 'high',
      'categories' => %w[work personal]
    }

    assert_query_state completed_tab['href'], expected_filters
    assert_query_state sort_link['href'], expected_filters.merge('completed' => 'false')
  end

  test 'clear filters preserves completion and sort only' do
    get todos_path, params: {
      description: 'report',
      priority: 'high',
      categories: %w[work],
      completed: 'false',
      sort: 'category',
      page: '2'
    }

    clear_link = css_select('a').find { |link| link.text.strip == 'Clear filters' }
    query = Rack::Utils.parse_nested_query(URI.parse(clear_link['href']).query)

    assert_equal({ 'completed' => 'false', 'sort' => 'category' }, query)
  end

  test 'accepts priority and category when creating todo' do
    assert_difference('Todo.count') do
      post todos_path, params: {
        todo: {
          description: 'Prepare pull request',
          completed: false,
          priority: 'high',
          category: 'work'
        }
      }
    end

    todo = Todo.order(:created_at).last

    assert_redirected_to todos_path
    assert_equal 'high', todo.priority
    assert_equal 'work', todo.category
  end

  private

  def assert_query_state(href, expected)
    query = Rack::Utils.parse_nested_query(URI.parse(href).query)

    expected.each do |key, value|
      assert_equal value, query[key]
    end
  end
end
