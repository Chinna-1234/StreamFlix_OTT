# StreamFlix OTT Platform

A responsive OTT-style frontend demo built with HTML, CSS and JavaScript, packaged as a Maven WAR for deployment to Apache Tomcat.

## Project structure

```text
StreamFlix-OTT/
├── pom.xml
├── README.md
└── src/
    └── main/
        └── webapp/
            ├── index.html
            └── assets/
                ├── style.css
                └── app.js
```

## Run locally

Requirements: Java JDK and Maven.

```bash
mvn clean package
```

The WAR file will be generated at:

```text
target/streamflix.war
```

Copy `target/streamflix.war` into Tomcat's `webapps/` directory and start/restart Tomcat. Then open:

```text
http://YOUR_TOMCAT_PUBLIC_IP:8080/streamflix/
```

## Jenkins build

Create a Jenkins Pipeline job connected to this GitHub repository. A simple build stage is:

```groovy
pipeline {
    agent any
    tools {
        maven 'Maven'
    }
    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }
        stage('Build WAR') {
            steps {
                sh 'mvn clean package'
            }
        }
    }
}
```

Configure the Maven tool name `Maven` in **Manage Jenkins → Tools** to match your Jenkins setup. This pipeline builds the WAR; configure a deployment stage or Tomcat deployment plugin/credentials separately to publish it to Tomcat.

## Notes

- This is a frontend demonstration, not a real streaming service.
- Movie cards use designed gradients; the hero uses a remote Unsplash background image, so internet access is needed for that image.
- Watch Now is a demo interaction. No video files, login, payment, backend, or streaming API are included.
