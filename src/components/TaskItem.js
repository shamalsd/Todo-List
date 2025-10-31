import React, { Component } from 'react';

export default class TaskItem extends Component {
  constructor(props) {
    super(props);
    this.state = {
      task: this.props.taskItem.task,
      isEditing: false,
    };
  }
  setEditingState = (isEditing) => {
    this.setState({ isEditing: isEditing });
  };
  toggleTask = () => {
    this.props.toggleTask(this.props.id);
  };
  deleteTask = () => {
    this.props.deleteTask(this.props.id);
  };
  handleChange = (event) => {
    this.setState({ task: event.target.value });
  };
  handleSubmit = (event) => {
    event.preventDefault();
    this.props.editTask(this.props.id, this.state.task);
    this.setState({ isEditing: false });
  };
  render() {
    return (
      <tr>
            <td>
              <div onSubmit={this.handleSubmit}>
                <input value={this.state.task} onChange={this.handleChange} autoFocus />
              </div>
            </td>
            <td>
              <button className="edit" onClick={() => this.setEditingState(true)}>Edit</button>
              <button className="delete" onClick={this.deleteTask}>Delete</button>
            </td>
      </tr>


    );
  }
}
