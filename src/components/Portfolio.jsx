import React, { Component } from "react";
import Toolbar from "./Toolbar";
import ProjectList from "./ProjectList";
import projectsData from "../data/projects";

class Portfolio extends Component {
  state = {
    selected: "All"
  };

  handleSelectFilter = (filter) => {
    this.setState({ selected: filter });
  };

  getFilteredProjects() {
    const { selected } = this.state;

    if (selected === "All") {
      return projectsData;
    }

    return projectsData.filter(
      project => project.category === selected
    );
  }

  render() {
    const filters = ["All", ...new Set(projectsData.map(p => p.category))];

    return (
      <>
        <Toolbar
          filters={filters}
          selected={this.state.selected}
          onSelectFilter={this.handleSelectFilter}
        />
        <ProjectList projects={this.getFilteredProjects()} />
      </>
    );
  }
}

export default Portfolio;
