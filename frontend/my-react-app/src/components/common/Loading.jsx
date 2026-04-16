const Loading = ({ size = 'md', text = 'Loading...' }) => {
  const spinnerClass = `loading-spinner ${
    size === 'sm' ? 'loading-spinner-sm' : 
    size === 'lg' ? 'loading-spinner-lg' : ''
  }`;

  return (
    <div className="loading-container">
      <div className={spinnerClass}></div>
      {text && <p className="loading-text">{text}</p>}
    </div>
  );
};

export default Loading;

// Skeleton Loader for Cards
export const CardSkeleton = () => (
  <div className="skeleton-card">
    <div className="flex items-center space-x-4 mb-4">
      <div className="skeleton skeleton-avatar"></div>
      <div className="flex-1">
        <div className="skeleton skeleton-title"></div>
        <div className="skeleton skeleton-text" style={{ width: '60%' }}></div>
      </div>
    </div>
    <div className="skeleton skeleton-text"></div>
    <div className="skeleton skeleton-text" style={{ width: '80%' }}></div>
    <div className="skeleton skeleton-text" style={{ width: '70%' }}></div>
  </div>
);

export const MatchesGridSkeleton = () => (
  <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
    {[1, 2, 3, 4, 5, 6].map(i => (
      <CardSkeleton key={i} />
    ))}
  </div>
);