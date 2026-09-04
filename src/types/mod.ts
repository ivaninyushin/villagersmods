export type ModLoader="Forge"|"NeoForge"|"Fabric"|"Quilt"; export type ReleaseType="stable"|"beta"|"alpha";
export interface ModRelease{version:string;minecraftVersion:string;loader:ModLoader;releaseType:ReleaseType;releaseDate:string;downloadUrl:string;changelog?:string[]}
export interface Mod{slug:string;name:string;tagline:string;shortDescription:string;description:string;image:string;categories:string[];minecraftVersions:string[];loaders:ModLoader[];latestVersion:string;features:string[];releases:ModRelease[];repositoryUrl?:string;documentationUrl?:string}
