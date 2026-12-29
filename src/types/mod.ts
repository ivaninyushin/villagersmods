export type LocalizedText={en:string;fi:string};
export type ModLoader="Bedrock"|"Forge"|"NeoForge"|"Fabric"|"Quilt"; export type ReleaseType="stable"|"beta"|"alpha";
export interface ModRelease{version:string;minecraftVersion:string;loader:ModLoader;releaseType:ReleaseType;releaseDate?:string;downloadUrl:string;changelog?:LocalizedText[]}
export interface ModScreenshot{src:string;alt:LocalizedText}
export interface Mod{slug:string;name:string;tagline:LocalizedText;shortDescription:LocalizedText;description:LocalizedText;image:string;categories:string[];minecraftVersions:string[];loaders:ModLoader[];latestVersion:string;features:LocalizedText[];screenshots?:ModScreenshot[];releases:ModRelease[];repositoryUrl?:string;documentationUrl?:string}
