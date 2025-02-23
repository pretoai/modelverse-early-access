#!/bin/bash

# Create testimonial images
for person in sarah michael emily; do
  convert -size 200x200 xc:lightgray -gravity center -pointsize 20 -annotate 0 "$person" "src/assets/images/testimonials/$person.jpg"
done

# Create company logos
for i in {1..4}; do
  convert -size 150x50 xc:lightgray -gravity center -pointsize 20 -annotate 0 "Company $i" "src/assets/images/logos/company$i.svg"
done

# Create feature images
convert -size 800x400 xc:lightgray -gravity center -pointsize 30 -annotate 0 "Hero Screenshot" "src/assets/images/hero-screenshot.png"
convert -size 400x300 xc:lightgray -gravity center -pointsize 20 -annotate 0 "Connect Model" "src/assets/images/connect-model.png"
convert -size 400x300 xc:lightgray -gravity center -pointsize 20 -annotate 0 "Configure Deployment" "src/assets/images/configure-deployment.png"
convert -size 400x300 xc:lightgray -gravity center -pointsize 20 -annotate 0 "Go Live" "src/assets/images/go-live.png"
