import * as React from 'react';
import {
  Switch,
  Route,
} from "react-router-dom";
import ElementEdit from '../../containers/ElementEdit';
import ElementTable from './ElementTable';

const Payment = ({ match, ...rest}) => {
  return (
    <div className="page-section">
        <Switch>
          <Route exactly path={`${match.path}/add`} component={ElementEdit} />
          <Route exactly path={`${match.path}/:id/edit`} children={(props) => {
            return <ElementEdit id={props.match.params.id}/>
          }} />
          <Route path={match.path} children={<ElementTable {...rest} />} />
        </Switch>
    </div>
  )
}

export default Payment;