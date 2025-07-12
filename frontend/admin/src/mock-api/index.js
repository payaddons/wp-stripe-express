const jsonServer = require( 'json-server' );
const fs = require( 'fs' );
const path = require( 'path' );
const remove = require( 'lodash/remove' );
const last = require( 'lodash/last' );
const { v4: uuidv4 } = require( 'uuid' );

const server = jsonServer.create();
server.use( jsonServer.bodyParser );

const port = 4000;
const prefix = '/v1/admin';

const getJSON = ( fileName ) => {
	return JSON.parse( getText( fileName ) );
};

const getText = ( fileName ) => {
	return fs.readFileSync( `${ __dirname }/${ fileName }`, { encoding: 'utf-8' } );
};

const getTemplatesText = ( fileName ) => {
	return fs.readFileSync( `${path.basename(path.dirname(__dirname))}/templates/${ fileName }`, { encoding: 'utf-8' } );
};

const writeJSON = ( fileName, content ) => {
	fs.writeFileSync( `${ __dirname }/${ fileName }`, JSON.stringify( content, null, 2 ) );
};

server.get( prefix + '/setting/stripe', ( req, res ) => {
	res.jsonp( getJSON( 'setting.json' ) );
} );

server.post( prefix + '/setting/stripe', ( req, res ) => {
	writeJSON( 'setting.json', req.body );
	res.jsonp( {
		success: true,
		code: 200,
		data: null,
		message: null,
	} );
} );

server.get( prefix + '/setting/plaid', ( req, res ) => {
	res.jsonp( getJSON( 'plaidsetting.json' ) );
} );

server.post( prefix + '/setting/plaid', ( req, res ) => {
	writeJSON( 'plaidsetting.json', req.body );
	res.jsonp( {
		success: true,
		code: 200,
		data: null,
		message: null,
	} );
} );

server.get( prefix + '/system/logs', ( req, res ) => {
	res.jsonp( { list: [ '2020-10-14.log', '2020-10-15.log' ] || [] } );
} );

server.get( prefix + '/system/logs/:name', ( req, res ) => {
	res.jsonp( { content: getText( req.params.name + '.log' ) } );
} );

server.get( prefix + '/element', ( req, res ) => {
	const items = getJSON( 'element.json' );
	res.jsonp( { list: items || [] } );
} );

server.get( prefix + '/email', ( req, res ) => {
	const email = getJSON( 'email.json' );
	res.jsonp( { 
		total: email.emails.length,
		list: email.emails
	} );
} );

server.get( prefix + '/email/setting', ( req, res ) => {
	const email = getJSON( 'email.json' );
	res.jsonp( { ...email.setting } );
} );

server.post( prefix + '/email/setting', ( req, res ) => {
	const email = getJSON( 'email.json' );
	Object.assign(email, { setting: req.body });
	writeJSON( 'email.json', email );
	res.jsonp( null );
} );

server.get( prefix + '/email/:id', ( req, res ) => {
	const email = getJSON( 'email.json' );
	const selectedEmail = email.emails.find(e => e.id === req.params.id );
	selectedEmail.htmlContent = getTemplatesText(`${selectedEmail.id}.html`);
	res.jsonp( selectedEmail || null );
} );

server.post( prefix + '/email/:id', ( req, res ) => {
	const email = getJSON( 'email.json' );
	const selectedEmail = email.emails.find(e => e.id === req.params.id );
	Object.assign(selectedEmail, req.body);
	writeJSON( 'email.json', email );
	res.jsonp( null );
} );

server.delete( prefix + '/element/:id', ( req, res ) => {
	const items = getJSON( 'element.json' );
	remove( items, ( item ) => item.id === parseInt( req.params.id ) );
	writeJSON( 'element.json', items );
	res.jsonp( null );
} );

server.post( prefix + '/element', ( req, res ) => {
	const newItem = req.body;
	const items = getJSON( 'element.json' );
	newItem.id = last(items).id + 1;
	newItem.createAt = new Date().getTime() / 1000;
	const newItems = items.concat( newItem );
	writeJSON( 'element.json', newItems );
	res.jsonp( newItem.id );
} );

server.put( prefix + '/element/:id', ( req, res ) => {
	const item = req.body;
	const items = getJSON( 'element.json' );
	const selectedItem = items.find( ( i ) => i.id === item.id );
	if ( selectedItem ) {
		Object.assign( selectedItem, item );
		writeJSON( 'element.json', items );
		res.jsonp( selectedItem );
	}
} );

server.get( prefix + '/stripe/get-payments', ( req, res ) => {
	const items = getJSON( 'payment.json' );
	res.jsonp( items );
} );

server.get( prefix + '/stripe/get-prices', ( req, res ) => {
	const items = getJSON( 'prices.json' );
	res.jsonp( items );
} );

server.get( prefix + '/stripe/generate-payment-link/:id', ( req, res ) => {
	res.jsonp( {
		url: `http://127.0.0.1:9000/index.php?rest_route=/stripe-express/v1/stripehook/payment-link/live/${req.params.id}`
	} );
} );

server.listen( port, () => {
	console.log( `JSON Server is running at ${ port }` );
} );
