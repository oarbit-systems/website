// types
import type LanguageResource from './LanguageResource';

interface Resource {
  [language: string]: LanguageResource;
}
interface Translation {
  [namespace: string]: Resource;
}

export default Translation;
