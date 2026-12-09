import {author} from './documents/author'
import {page} from './documents/page'
import {project} from './documents/project'
import {article} from './documents/article'
import {callToAction} from './objects/callToAction'
import {infoSection} from './objects/infoSection'
import {contactBlock} from './objects/contactBlock'
import {contactPerson} from './objects/contactPerson'
import {socialNetwork} from './objects/socialNetwork'
import {projectCTA} from './objects/projectCTA'
import {imageCTA} from './objects/imageCTA'
import {gallery} from './objects/gallery'
import {legalPage} from './objects/legalPage'
import {home} from './singletons/pages/home'
import {contact} from './singletons/pages/contact'
import {about} from './singletons/pages/about'
import {legal} from './singletons/pages/legal'
import {settings} from './singletons/settings'
import {link} from './objects/link'
import {blockContent} from './objects/blockContent'
import {articles} from './singletons/sections/articles'
import {footer} from './singletons/sections/footer'
import {articleContent} from "./objects/articleContent";
import {articleImageBlock} from "./objects/articleImageBlock";
import {articleImageSlider} from "./objects/articleImageSlider";
import {articlesPage} from "./singletons/pages/articles";
import {projectsPage} from "./singletons/pages/projects";
import {welcome} from "./singletons/sections/welcome";
import {inlineRichText} from "./objects/inlineRichText";
import {projectImage} from './objects/project/projectImage'
import {projectImagesBlock} from './objects/project/projectImagesBlock'
import {projectTextBlock} from './objects/project/projectTextBlock'

// Export an array of all the schema types.  This is used in the Sanity Studio configuration. https://www.sanity.io/docs/schema-types
export const schemaTypes = [
  // ***Singletons***
  settings,
  home,
  contact,
  about,
  legal,
  articles,
  footer,
  articlesPage,
  projectsPage,
  welcome,
  // ***Documents***
  page,
  project,
  article,
  author,
  // ***Objects***
  blockContent,
  inlineRichText,
  infoSection,
  callToAction,
  link,
  contactBlock,
  contactPerson,
  legalPage,
  socialNetwork,
  projectCTA,
  imageCTA,
  gallery,
  articleImageSlider,
  articleContent,
  articleImageBlock,
  // Project page
  projectImage,
  projectImagesBlock,
  projectTextBlock,
]
