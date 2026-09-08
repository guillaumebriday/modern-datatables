# frozen_string_literal: true

class SelectFilterComponent < ApplicationComponent
  SELECT_CLASSES = %w[
    mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200
    focus:ring-opacity-50
  ].join(' ').freeze

  def initialize(name:, label:, options:, selected: nil, multiple: false, prompt: nil) # rubocop:disable Lint/MissingSuper, Metrics/ParameterLists
    @name = name
    @label = label
    @options = options
    @selected = selected
    @multiple = multiple
    @prompt = prompt
  end

  def call
    tag.div(class: 'min-w-44') do
      safe_join([label, select])
    end
  end

  private

  def label
    helpers.label_tag field_id, @label, class: 'block text-sm font-medium text-gray-700'
  end

  def select
    helpers.select_tag(
      field_name,
      helpers.options_for_select(@options, @selected),
      class: SELECT_CLASSES,
      id: field_id,
      multiple: @multiple,
      prompt: @multiple ? nil : @prompt,
      data: { action: 'change->auto-submit#submit' }
    )
  end

  def field_id
    "filter_#{@name.to_s.delete_suffix('[]')}"
  end

  def field_name
    @multiple ? "#{@name.to_s.delete_suffix('[]')}[]" : @name
  end
end
