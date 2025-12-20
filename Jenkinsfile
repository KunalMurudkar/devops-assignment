pipeline {
  agent any

  environment {
    TF_DIR = 'terraform'
  }

  stages {

    stage('Checkout') {
      steps {
        checkout scm
      }
    }

    stage('Trivy IaC Scan') {
      steps {
        sh '''
          trivy config \
            --severity CRITICAL \
            --exit-code 1 \
            --format json \
            --output trivy-report.json \
            ${TF_DIR}
        '''
        archiveArtifacts artifacts: 'trivy-report.json', allowEmptyArchive: false
      }
    }

    stage('Terraform Plan') {
      steps {
        dir("${TF_DIR}") {
          sh 'terraform init -input=false'
          sh 'terraform plan -no-color'
        }
      }
    }
  }
}
