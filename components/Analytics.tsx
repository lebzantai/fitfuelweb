const ANALYTICS_ENABLED = false;

const Analytics = () => {
  if (!ANALYTICS_ENABLED) {
    return null;
  }
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `console.info('Analytics placeholder enabled.');`
      }}
    />
  );
};

export default Analytics;
