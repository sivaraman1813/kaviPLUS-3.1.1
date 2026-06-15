import os
import re

def main():
    root_dir = "."
    for subdir, dirs, files in os.walk(root_dir):
        if "node_modules" in subdir or ".git" in subdir:
            continue
        for file in files:
            if not file.endswith(".js"):
                continue
            filepath = os.path.join(subdir, file)
            with open(filepath, "r", encoding="utf-8") as f:
                content = f.read()

            # replacements
            # Example 1: var url = "mongodb://localhost:27017/";
            content = re.sub(r'["\']mongodb://(?:127.0.0.1|localhost):27017/?["\']', 'process.env.MONGODB_URI || "mongodb://localhost:27017/"', content)
            
            # Example 2: mongoose.connect('mongodb://localhost/KaviPLUS');
            content = re.sub(r'["\']mongodb://localhost(?:/\w+)?["\']', 'process.env.MONGODB_URI || "mongodb://localhost/KaviPLUS"', content)
            
            with open(filepath, "w", encoding="utf-8") as f:
                f.write(content)

if __name__ == "__main__":
    main()
