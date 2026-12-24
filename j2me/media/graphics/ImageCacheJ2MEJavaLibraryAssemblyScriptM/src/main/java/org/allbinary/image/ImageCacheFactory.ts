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
// package org.allbinary.image

@global export class ImageCacheFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.image.ImageCacheFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ImageCacheFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); ImageCacheFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ImageCacheFactory.jclinitDone = true;
        ImageCacheFactory.jclinit_IMAGE_CACHE(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_IMAGE_CACHE: ImageCache | null = null;
    static get IMAGE_CACHE(): ImageCache | null {
        ImageCacheFactory.jclinit();
        return ImageCacheFactory.jv_IMAGE_CACHE;
    }
    static set IMAGE_CACHE(value: ImageCache | null) {
        ImageCacheFactory.jclinit();
        ImageCacheFactory.jv_IMAGE_CACHE = value;
    }
    static jclinit_IMAGE_CACHE(): void {
        ImageCacheFactory.jv_IMAGE_CACHE = new ImageCache().jinit_ImageCache_0();
    }

    jinit_ImageCacheFactory_0(): ImageCacheFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): ImageCache | null {
        return ImageCacheFactory.IMAGE_CACHE;
    }
    

    static init(): void {
    }
}

