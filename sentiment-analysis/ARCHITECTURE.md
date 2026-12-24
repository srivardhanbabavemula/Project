# VADER Sentiment Analysis architecture

~~~text
Browser → FastAPI route → VADER analyzer and lexicon → Polarity scores → Browser result
~~~

The source collection includes NLTK and VADER. The hosted example uses VADER with three synthetic sentences and does not accept free-form input.

## End-to-end check

Choose Positive and Negative. Their compound scores should have opposite signs. An unlisted sample ID should return HTTP 404.
