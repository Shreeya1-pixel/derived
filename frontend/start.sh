#!/bin/bash
echo "Starting frontend preview server..."
# Use PORT from env or default to 5173
PORT=${PORT:-5173}
# Use 'serve' which was added to devDependencies
# If dist folder doesn't exist, we might need to build (though Railway usually handles build separately)
if [ ! -d "dist" ]; then
    echo "Dist folder not found, running build..."
    npm run build
fi

npx serve -s dist -l $PORT
