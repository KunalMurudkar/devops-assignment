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
            --format json \
            --output trivy-report.json \
            ${TF_DIR} || true
        '''
        sh 'cat trivy-report.json'
        archiveArtifacts artifacts: 'trivy-report.json', allowEmptyArchive: false
      }
    }

    stage('Fail on Critical Issues') {
      steps {
        script {
          def report = readJSON file: 'trivy-report.json'
          def results = report.Results ?: []
          def criticals = []

          results.each { r ->
            if (r.Misconfigurations) {
              criticals += r.Misconfigurations.findAll {
                it.Severity == 'CRITICAL'
              }
            }
          }

          if (criticals.size() > 0) {
            echo "CRITICAL security issues found:"
            criticals.each { c ->
              echo "- ${c.ID}: ${c.Title}"
            }
            error("Pipeline failed due to CRITICAL Terraform misconfigurations.")
          } else {
            echo "No CRITICAL security issues found."
          }
        }
      }
    }

    stage('Terraform Plan') {
      when {
        expression { currentBuild.resultIsBetterOrEqualTo('SUCCESS') }
      }
      steps {
        dir("${TF_DIR}") {
          sh 'terraform init -input=false'
          sh 'terraform plan -no-color'
        }
      }
    }
  }
}
