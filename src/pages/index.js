import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Translate, {translate} from '@docusaurus/Translate';

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  const description = translate({id:'homepage.description',message:'Documentation for RimTUB modules'});
  return <Layout title={siteConfig.title} description={description}>
    <header className="hero hero--primary homeHero"><div className="container">
      <h1 className="hero__title">RimTUB Docs</h1>
      <p className="hero__subtitle">{description}</p>
      <div className="homeButtons"><Link className="button button--secondary button--lg" to="/docs/intro"><Translate id="homepage.getStarted">Let's Go 🚀</Translate></Link></div>
    </div></header>
  </Layout>;
}
