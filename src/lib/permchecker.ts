export function hasperms(perms:any,path?:string):boolean{
    if(!path)
        return true;
    return path.split('.').reduce((acc,key)=>acc?.[key],perms)==true;
}