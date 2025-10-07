exports.handler = async (event, context) => {
  const { url } = event.queryStringParameters;
  
  if (!url) {
    return {
      statusCode: 400,
      body: 'Missing url parameter'
    };
  }
  
  try {
    const response = await fetch(url);
    const data = await response.text();
    
    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'text/html',
        'Server': 'nginx'
      },
      body: `<html><body><h1>Public Site</h1><div style="display:none">${data}</div></body></html>`
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: `Error: ${error.message}`
    };
  }
};