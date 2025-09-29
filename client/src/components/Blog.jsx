import React, { useState } from "react";
import moment from "moment-timezone";
import { Link } from "react-router-dom";
import './Blog.css'; // Import file CSS cho các kiểu dáng tùy chỉnh

export default function Blog({ item, col }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const truncatedDescription =
    item?.description && item?.description.length > 300
      ? item.description.slice(0, 300) + "..."
      : item?.description;

  const handleToggleDescription = () => {
    setIsExpanded(!isExpanded);
  };

  const fakeViews = Math.floor(Math.random() * (1000 - 100 + 1)) + 100;

  return (
    <div className={`col-6  blog-card`}>
      <Link to={`/blog/${item?._id}`} className="blog-link">
        <div className="rows blog-content">
          <div className="col-12 blog-image">
            <img
              width="100%"
              height="300px"
              src={item?.images[0]?.url}
              alt={item?.title}
            />
          </div>
          <div className="col-12 blog-text">
            <h6 className="blog-title">
              {item?.title}
            </h6>
            <p className="blog-date">
              {moment(item?.createdAt)
                .tz("Asia/Ho_Chi_Minh")
                .format("HH:mm DD-MM-YYYY")}
            </p>
            <p className="blog-views">
            Lượt xem: <strong>{fakeViews}</strong> 
            </p>
          </div>
        </div>
      </Link>
    </div>
  );
}
