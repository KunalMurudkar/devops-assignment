variable "region" {
  type    = string
  default = "us-central1"
}

variable "zone" {
  type    = string
  default = "us-central1-a"
}

variable "instance_name" {
  type    = string
  default = "devops-vm"
}

variable "machine_type" {
  type    = string
  default = "e2-micro"
}

variable "image_family" {
  type    = string
  default = "debian-11"
}

variable "image_project" {
  type    = string
  default = "debian-cloud"
}

variable "project_id" {
  description = "project ID"
  type        = string
}