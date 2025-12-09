import 'react-loading-skeleton/dist/skeleton.css';
import Skeleton from 'react-loading-skeleton';
import React from 'react';


export default function MovieSkeleton() {
    return (
      <div className="card">
        <div className="imgBox">
          <Skeleton height={300} width={200} />
        </div>
        <div className="descriptionBox">
          <Skeleton height={20} width={180} style={{ marginTop: 10 }} />
          <Skeleton height={15} width={100} />
          <Skeleton height={50} width={200} />
        </div>
      </div>
    );
  }