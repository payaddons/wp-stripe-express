import * as React from 'react';
import {
  Switch,
  Route,
} from "react-router-dom";
import EmailDetail from './EmailDetail';
import EmailList from './EmailList';
import './Email.scss';

export default ({ match, ...rest}) => {
  return (
    <div className="page-section">
        <Switch>
          <Route exactly path={`${match.path}/:id/edit`} children={(props) => {
            return <EmailDetail id={props.match.params.id}/>
          }} />
          <Route path={match.path} children={<EmailList {...rest} />} />
        </Switch>
    </div>
  )
}