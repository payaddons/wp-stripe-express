import React, { useEffect, useState, useCallback } from 'react';
import PlaidSetting from '../components/PlaidSetting/Setting';
import { getPlaidSetting, savePlaidSetting } from '../services';

const PlaidSettingPage = () => {
  const [setting, setSetting] = useState(null);
  const handleSave = useCallback(
    (value) => {
      savePlaidSetting(value);
  }, []);
  useEffect(() => {
    const fetchSetting = async () => {
      setSetting(await getPlaidSetting());
    }
    fetchSetting();
  }, []);
  return (<PlaidSetting setting={setting} onSave={handleSave} />);
}

export default PlaidSettingPage;