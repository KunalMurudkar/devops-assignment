pipeline {
  agent any

  environment {
    TF_DIR = 'terraform'
    TF_VAR_allowed_ssh_cidr = '49.36.40.12/32'
    TF_VAR_project_id = 'devops-assignment-lendenclub'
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
