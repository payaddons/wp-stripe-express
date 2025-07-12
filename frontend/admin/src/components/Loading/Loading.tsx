import React from 'react';
import { connect } from 'react-redux';
import './Loading.scss';

const Loading = ({ loading }) => {
  if (!loading) return null;
  return <div className="loading-mask">
      <div className="center">
        <div className="spinner-border text-success" role="status">
          <span className="sr-only">Loading...</span>
        </div>
      </div>
  </div>;
}

const mapStateToProps = (state, ownProps) => ({
  loading: state.application.loading
});

export default connect(mapStateToProps, null)(Loading);