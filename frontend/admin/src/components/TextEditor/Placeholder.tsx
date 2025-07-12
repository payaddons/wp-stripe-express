import React, { Component } from 'react';
import { EditorState, Modifier } from 'draft-js';

const cover = {
  position: 'fixed',
  top: '0px',
  right: '0px',
  bottom: '0px',
  left: '0px',
}

export const placeholderOptions = [
  { key: "site_url", value: "{site_url}", text: "site url" },
  { key: "site_title", value: "{site_title}", text: "site title" },
  { key: "site_address", value: "{site_address}", text: "site address" },
  { key: "amount", value: "{amount}", text: "amount" },
  { key: "currency", value: "{currency}", text: "currency" },
  { key: "amount_currency", value: "{amount_currency}", text: "amount currency" },
  { key: "payment_id", value: "{payment_id}", text: "payment id" },
  { key: "payment_type", value: "{payment_type}", text: "payment type" },
  { key: "description", value: "{description}", text: "description" },
  { key: "receipt_url", value: "{receipt_url}", text: "receipt url" },
  { key: "receipt_email", value: "{receipt_email}", text: "receipt email" },
  { key: "customer_email", value: "{customer_email}", text: "customer email" },
  { key: "customer_name", value: "{customer_name}", text: "customer name" },
  { key: "customer_phone", value: "{customer_phone}", text: "customer phone" },
  { key: "shipping_address", value: "{shipping_address}", text: "shipping address" },
  { key: "error_message", value: "{error_message}", text: "error message" },
  { key: "metadata", value: "{metadata}", text: "metadata" },
];

class Placeholders extends Component {
  state = {
    open: false
  }

  openPlaceholderDropdown = () => this.setState({ open: !this.state.open })

  addPlaceholder = (placeholder) => {
    const { editorState, onChange } = this.props;
    const contentState = Modifier.replaceText(
      editorState.getCurrentContent(),
      editorState.getSelection(),
      placeholder,
      editorState.getCurrentInlineStyle(),
    );
    onChange(EditorState.push(editorState, contentState, 'insert-characters'));
  }

  listItem = placeholderOptions.map(item => (
    <li
      onClick={this.addPlaceholder.bind(this, item.value)}
      key={item.key}
      className="rdw-dropdownoption-default placeholder-li"
    >{item.text}</li>
  ))

  render() {
    return (
      <div onClick={this.openPlaceholderDropdown} className="rdw-block-wrapper" aria-label="rdw-block-control">
        <div className="rdw-dropdown-wrapper rdw-block-dropdown" aria-label="rdw-dropdown">
          <div className="rdw-dropdown-selectedtext" title="Placeholders">
            <span>Placeholder</span>
            <div className={`rdw-dropdown-caretto${this.state.open ? "close" : "open"}`}></div>
          </div>
          <ul className={`rdw-dropdown-optionwrapper rdw-placeholder-optionwrapper ${this.state.open ? "" : "placeholder-ul"}`}>
            {this.listItem}
          </ul>
        </div>
        {this.state.open && <div style={cover as any} onClick={() => {
          this.setState({ open: false })
        }} />
        }
      </div>
    );
  }
}

export default Placeholders;