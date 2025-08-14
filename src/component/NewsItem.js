import React, { Component } from 'react';

export class NewsItem extends Component {
  render() {
    const { title, description, imageUrl, newsUrl } = this.props;
    return (
      <div className="my-3">
        <div className="card" style={{ width: "18rem" }}>
          <img src={imageUrl || "https://media.cnn.com/api/v1/images/stellar/prod/gettyimages-2078951437.jpg?c=16x9&q=h_653,w_1160,c_fill/f_avif"} className="card-img-top" alt="News" />
          <div className="card-body">
            <h5 className="card-title">{title || "No Title"}...</h5>
            <p className="card-text">{description || "No Description available"}...</p>
            <a href={newsUrl} target="_blank" rel="noreferrer" className="btn btn-dark">
              Read More
            </a>
          </div>
        </div>
      </div>
      
    );
  }
}

export default NewsItem;
