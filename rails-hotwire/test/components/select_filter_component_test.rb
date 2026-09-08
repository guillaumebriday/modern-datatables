# frozen_string_literal: true

require 'test_helper'

class SelectFilterComponentTest < ViewComponent::TestCase
  test 'renders labeled single select with prompt and selected value' do
    rendered = render_inline SelectFilterComponent.new(
      name: :priority,
      label: 'Priority',
      options: [%w[Low low], %w[High high]],
      selected: 'high',
      prompt: 'All priorities'
    )

    assert_equal 'Priority', rendered.at_css("label[for='filter_priority']").text

    select = rendered.at_css("select#filter_priority[name='priority']")

    assert_equal 'change->auto-submit#submit', select['data-action']
    assert_nil select['multiple']
    assert_equal 'All priorities', select.at_css('option').text
    assert_equal 'High', select.at_css("option[value='high'][selected]").text
  end

  test 'renders Rails-compatible multiple select' do
    rendered = render_inline SelectFilterComponent.new(
      name: :categories,
      label: 'Categories',
      options: [%w[Work work], %w[Personal personal]],
      selected: %w[work personal],
      multiple: true
    )

    select = rendered.at_css("select#filter_categories[name='categories[]'][multiple]")

    assert_equal 2, select.css('option[selected]').count
  end
end
