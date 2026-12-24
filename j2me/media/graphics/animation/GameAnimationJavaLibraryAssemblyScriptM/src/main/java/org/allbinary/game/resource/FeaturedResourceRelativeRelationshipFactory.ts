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
// package org.allbinary.game.resource
// import org.allbinary.graphics.PointFactory
// import org.allbinary.graphics.RelativeRelationship
// import org.allbinary.layer.AllBinaryLayer
// import org.allbinary.layer.relationship.RelativeLayerRelationship
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD
// import org.allbinary.util.BasicArrayListUtil

@global export class FeaturedResourceRelativeRelationshipFactory extends FeaturedResourceFactory {

    jclassName(): string {
        return "org.allbinary.game.resource.FeaturedResourceRelativeRelationshipFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (FeaturedResourceRelativeRelationshipFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); FeaturedResourceRelativeRelationshipFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        FeaturedResourceRelativeRelationshipFactory.jclinitDone = true;
        FeaturedResourceRelativeRelationshipFactory.jclinit_INSTANCE(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_INSTANCE: FeaturedResourceRelativeRelationshipFactory | null = null;
    static get INSTANCE(): FeaturedResourceRelativeRelationshipFactory | null {
        FeaturedResourceRelativeRelationshipFactory.jclinit();
        return FeaturedResourceRelativeRelationshipFactory.jv_INSTANCE;
    }
    static set INSTANCE(value: FeaturedResourceRelativeRelationshipFactory | null) {
        FeaturedResourceRelativeRelationshipFactory.jclinit();
        FeaturedResourceRelativeRelationshipFactory.jv_INSTANCE = value;
    }
    static jclinit_INSTANCE(): void {
        FeaturedResourceRelativeRelationshipFactory.jv_INSTANCE = new FeaturedResourceRelativeRelationshipFactory().jinit_FeaturedResourceRelativeRelationshipFactory_0();
    }
    basicArrayListUtil: BasicArrayListUtil | null = null;

    jfields_FeaturedResourceRelativeRelationshipFactory(): void {
    this.basicArrayListUtil = BasicArrayListUtil.getInstance();
    }
    

    jinit_FeaturedResourceRelativeRelationshipFactory_0(): FeaturedResourceRelativeRelationshipFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_FeaturedResourceFactory_0();
        this.jfields_FeaturedResourceRelativeRelationshipFactory();
        return this;
    }
    

    static getInstance(): FeaturedResourceRelativeRelationshipFactory | null {
        return FeaturedResourceRelativeRelationshipFactory.INSTANCE;
    }
    

    getRelativeRelationshipList(resource: string | null, layer: AllBinaryLayer | null): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        let featureReleaseList: BasicArrayList | null = this.getList(); if (JThrowable.pending !== null) return null;
        let size: i32 = jnp(this.getList()).size(); if (JThrowable.pending !== null) return null;
        for (let index: i32 = 0; index < size; index++) {
            let featureInterface: ResourceRelativeRelationshipFactoryInterface | null = changetype<ResourceRelativeRelationshipFactoryInterface | null>(JArrays.get(featureReleaseList!.objectArray, index)); if (JThrowable.pending !== null) return null;
            if (featureInterface!.isFeature()) { if (JThrowable.pending !== null) return null;
                let list: BasicArrayList | null = featureInterface!.getResourceRelativeRelationshipList(resource); if (JThrowable.pending !== null) return null;
                if (list != this.basicArrayListUtil!.getImmutableInstance()) { if (JThrowable.pending !== null) return null;
                    return this.duplicate(list, layer);
                } if (JThrowable.pending !== null) return null;
            } if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JException().jinit_JException_1(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append("Not available for current feature selection or Resource: ")).append(resource)))); return null; }
        return null;
    }
    

    duplicate(list: BasicArrayList | null, layer: AllBinaryLayer | null): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        let pointFactory: PointFactory | null = PointFactory.getInstance(); if (JThrowable.pending !== null) return null;
        let newList: BasicArrayList | null = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) return null;
        let size: i32 = list!.size(); if (JThrowable.pending !== null) return null;
        for (let index: i32 = 0; index < size; index++) {
            let relativeRelationship: RelativeRelationship | null = changetype<RelativeRelationship | null>(JArrays.get(list!.objectArray, index)); if (JThrowable.pending !== null) return null;
            newList!.add(new RelativeLayerRelationship().jinit_RelativeLayerRelationship_3(layer, pointFactory!.createXY(relativeRelationship!.getX(), relativeRelationship!.getY()), jnp<BasicArrayListUtil | null>(BasicArrayListUtil.getInstance()).getImmutableInstance())); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return newList;
    }
}

