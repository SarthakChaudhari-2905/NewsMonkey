import React, { Component } from "react";
import NewsItem from "./NewsItem";

export class News extends Component {
  constructor() {
    super();
    this.state = {
      articles: [],
      loading: true,
      page: 1
    };
  }

  async componentDidMount() {
    const url =
      `https://newsapi.org/v2/top-headlines?country=us&category=business&apiKey=24785b9348ea44168ca6cf9c5a2d0b1d&page=${this.state.page - 1}&pagesize=10`;

    try {
      const response = await fetch(url);
      const data = await response.json();
      this.setState({
        articles: data.articles,
        loading: false,
      });
    } catch (error) {
      console.error("Error fetching articles:", error);
      this.setState({ loading: false });
    }
  }
  previousClick = async () => {
    const url =
      `https://newsapi.org/v2/top-headlines?country=us&category=business&apiKey=24785b9348ea44168ca6cf9c5a2d0b1d&page=${this.state.page - 1}&pagesize=10`;

    try {
      const response = await fetch(url);
      const data = await response.json();
      this.setState({
        articles: data.articles,
        loading: false,
        page: this.state.page - 1,
        totaresults: data.totalresults
      });
    } catch (error) {
      console.error("Error fetching articles:", error);
      this.setState({ loading: false });
    }
  }

  nextClick = async () => {
  if (this.state.page + 1 > Math.ceil(this.state.totalresults / 10)) {
    // No more pages, exit early
    return;
  } else {
    const url = `https://newsapi.org/v2/top-headlines?country=us&category=business&apiKey=24785b9348ea44168ca6cf9c5a2d0b1d&page=${this.state.page + 1}&pagesize=10`;

    try {
      const response = await fetch(url);
      const data = await response.json();
      this.setState({
        articles: data.articles,
        loading: false,
        page: this.state.page + 1,
        totalresults: data.totalResults, // note: case fixed
      });
    } catch (error) {
      console.error("Error fetching articles:", error);
      this.setState({ loading: false });
    }
  }
};


  render() {
    return (
      <div className="container my-3">
        <h2>NewsMonkey – Top Headlines</h2>

        {this.state.loading ? (
          <h4>Loading...</h4>
        ) : (
          <div className="row">
            {this.state.articles.map((article) => (
              <div className="col-md-4" key={article.url}>
                <NewsItem
                  title={Element.title ? "" : article.title.slice(0, 45)}
                  description={Element.title ? "" : article.title.slice(0, 88)}
                  imageUrl={article.urlToImage}
                  newsUrl={article.url}
                />
              </div>
            ))}
          </div>
        )}
        <div className='conatiner d-flex justify-content-between'>
          <button disabled={this.state.page <= 1} type="button" onClick={this.previousClick} class="btn btn-dark">&larr; previous</button>
          <button type="button" onClick={this.nextClick} class="btn btn-dark">Next &rarr; </button>
        </div>

      </div>

    );
  }
}

export default News;
