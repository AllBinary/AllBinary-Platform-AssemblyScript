/*
 *
 * AllBinary Open License Version 1
 * Copyright (c) 2011 AllBinary
 * 
 * By agreeing to this license you and any business entity you represent are
 * legally bound to the AllBinary Open License Version 1 legal agreement.
 * 
 * You may obtain the AllBinary Open License Version 1 legal agreement from
 * AllBinary or the root directory of AllBinary's AllBinary Platform repository.
 * 
 * Created By: Travis Berthelot
 *  
 */
// Generated Code Do Not Modify
// package org.allbinary.image.opengles
// import org.allbinary.image.ImageCache

//OpenGLESNullImageJavaLibrary
@global export class OpenGLImageCacheFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.image.opengles.OpenGLImageCacheFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (OpenGLImageCacheFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); OpenGLImageCacheFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        OpenGLImageCacheFactory.jclinitDone = true;
        OpenGLImageCacheFactory.jclinit_IMAGE_CACHE(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_IMAGE_CACHE: ImageCache | null = null;
    static get IMAGE_CACHE(): ImageCache | null {
        OpenGLImageCacheFactory.jclinit();
        return OpenGLImageCacheFactory.jv_IMAGE_CACHE;
    }
    static set IMAGE_CACHE(value: ImageCache | null) {
        OpenGLImageCacheFactory.jclinit();
        OpenGLImageCacheFactory.jv_IMAGE_CACHE = value;
    }
    static jclinit_IMAGE_CACHE(): void {
        OpenGLImageCacheFactory.jv_IMAGE_CACHE = ImageCache.NULL_IMAGE_CACHE;
    }

    jinit_OpenGLImageCacheFactory_0(): OpenGLImageCacheFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): ImageCache | null {
        return OpenGLImageCacheFactory.IMAGE_CACHE;
    }
    

    static init(): void {
        if (OpenGLImageCacheFactory.IMAGE_CACHE == null) {
        }
    }
}

