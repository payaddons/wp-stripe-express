import React, { useState } from 'react';
import { EditorState, ContentState, convertFromRaw, convertToRaw } from 'draft-js';
import { Editor } from 'react-draft-wysiwyg';
import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";
import draftToHtml from 'draftjs-to-html';
import htmlToDraft from 'html-to-draftjs';
import toolbar from './Toolbar.config';
import Placeholder from './Placeholder';
import './TextEditor.scss';

interface Props {
  jsonContent?: any,
  htmlContent?: any,
  onContentStateChange?: ({jsonContent, htmlContent}) => void;
}

const EditorComponent = (props: Props) => {
  let defaultState = EditorState.createEmpty();

  if(props.jsonContent) {
    defaultState = EditorState.createWithContent(convertFromRaw(props.jsonContent));
  }
  if(props.htmlContent) {
    const contentBlock = htmlToDraft(props.htmlContent);
    const contentState = ContentState.createFromBlockArray(contentBlock.contentBlocks);
    defaultState = EditorState.createWithContent(contentState);
  }
  const [editorState, setEditorState] = useState(defaultState);
    return (
      <Editor
        editorState={editorState}
        wrapperClassName="text-editor-wrapper"
        editorClassName="text-editor"
        onContentStateChange={(contentState) => {
          props.onContentStateChange && props.onContentStateChange({
            jsonContent: contentState,
            htmlContent: draftToHtml(convertToRaw(editorState.getCurrentContent()))
          })
        }}
        onEditorStateChange={(editorState) => {
          setEditorState(editorState);
        }}
        toolbar={toolbar}
        toolbarCustomButtons={[<Placeholder />]}
      />
    )
}

export default EditorComponent;