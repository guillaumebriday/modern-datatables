# frozen_string_literal: true

class Api::V1::TodosController < Api::V1::BaseController
  before_action :set_todo, only: %i[show update]

  def index
    pagy, todos = pagy Todo.by_description(params[:description]).order(created_at: :desc)

    links = pagy.data_hash(data_keys: %i[count page limit last in from to previous next])
                .transform_keys(previous: :prev)

    render json: TodoSerializer.new(todos, links: links)
  end

  def show
    render json: TodoSerializer.new(@todo)
  end

  def create
    todo = Todo.new(todo_params)

    if todo.save
      render json: TodoSerializer.new(todo), status: :created
    else
      render json: { error: todo.errors.full_messages.first }, status: :unprocessable_content
    end
  end

  def update
    @todo.attributes = todo_params

    if @todo.save
      render json: TodoSerializer.new(@todo)
    else
      render json: { error: @todo.errors.full_messages.first }, status: :unprocessable_content
    end
  end

  private

  def set_todo
    @todo = Todo.find(params.expect(:id))
  end

  def todo_params
    params
      .expect(
        todo: %i[
          description
          completed
        ]
      )
  end
end
