package com.ecommerce.service;

import org.bson.Document;
import org.springframework.data.mongodb.core.FindAndModifyOptions;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.data.mongodb.core.query.Update;
import org.springframework.stereotype.Service;

@Service
public class IdSequenceService {

    private static final String SEQUENCE_COLLECTION = "database_sequences";

    private final MongoTemplate mongoTemplate;

    public IdSequenceService(MongoTemplate mongoTemplate) {
        this.mongoTemplate = mongoTemplate;
    }

    public long nextId(String sequenceName) {
        Document sequence = mongoTemplate.findAndModify(
                Query.query(Criteria.where("_id").is(sequenceName)),
                new Update().inc("value", 1),
                FindAndModifyOptions.options().returnNew(true).upsert(true),
                Document.class,
                SEQUENCE_COLLECTION
        );

        if (sequence == null || !(sequence.get("value") instanceof Number value)) {
            throw new IllegalStateException("Could not allocate an ID for " + sequenceName);
        }
        return value.longValue();
    }
}
