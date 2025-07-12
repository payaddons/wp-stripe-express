import { connect } from 'react-redux';
import ElementEdit from '../components/Element/ElementEdit';
import { createElement, updateElement, getSelectedItem } from '../redux/ducks/Element';

const mapStateToProps = (state, ownProps) => ({
  item: ownProps.id
    ? getSelectedItem(state, ownProps)
    : null,
  ...ownProps
});

export default connect(mapStateToProps, {
  createElement,
  updateElement,
})(ElementEdit)