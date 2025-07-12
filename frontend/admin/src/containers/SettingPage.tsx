import React from 'react';
import { connect } from 'react-redux';
import { getSetting, saveSetting } from '../redux/ducks/setting';
import Setting from '../components/Setting/Setting';
import { ISetting } from '../types';

interface Props {
  setting: ISetting,
  getSetting: Function,
  saveSetting: (values: ISetting) => Promise<void>,
}

class SettingPage extends React.Component<Props> {
  componentDidMount = () => {
    this.props.getSetting();
  }

  render = () => {
    const { setting, saveSetting } = this.props;
    return (<Setting setting={setting} onSave={saveSetting} />);
  }
}

const mapStateToProps = (state) => ({
  setting: state.setting
})

export default connect(mapStateToProps, {
  getSetting,
  saveSetting,
})(SettingPage)