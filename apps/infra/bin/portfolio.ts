import { App, Validations } from 'aws-cdk-lib'
import { AwsSolutionsChecks } from 'cdk-nag'
import { PortfolioStack } from '../lib/portfolio-stack'

const app = new App()

new PortfolioStack(app, 'PortfolioStack', {
  env: {
    account: app.node.getContext('accountId'), // Required because of HostedZone lookup
    region: 'us-east-1', // Required, see https://docs.aws.amazon.com/acm/latest/userguide/acm-regions.html
  },
})

Validations.of(app).addPlugins(new AwsSolutionsChecks(app))
