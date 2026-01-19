const http=require('http');
const server=http.createServer((req,res)=>{

	if(req.url=='/'){
		res.end(`
			<h1>Welcome to Home Page</h1>
			`);
	}

});

server.listen(3000,()=>{
   console.log('Server listening on port 3000');
});