
LOG_DIR="./logs"

if [ ! -d "$LOG_DIR" ]; then
    echo "No logs directory found. Skipping cleanup."
    exit 0
fi

echo "Cleaning up logs older than 7 days in $LOG_DIR..."
find "$LOG_DIR" -type f -name "*.log" -mtime +7 -exec rm -v {} \;
echo "Cleanup complete."