const projectsData = [
    {
        title: 'React Application',
        type: 'react',
        img: 'cat.jpg',
        description: `This is a react app to display developer's skills. It features a responsive design, a 
        contact form, and links to the developer's GitHub profile.`,
        href: '#',
    },
];
const projectsContainer = document.querySelector('.projects');
projectsData.forEach((project) => {
    const projectCard = createProjectCard(project);
    if (projectCard) {
        projectsContainer.appendChild(projectCard);
    }
});

function createProjectCard(project) {
    const { title, type, img, description, href } = project;
    if (!title || !type || !img || !description || !href) {
        return null;
    }

    const imgElement = createElement('img', {
        classList: 'project-card-image',
        attrs: {
            src: img,
            alt: `The preview of the project ${project.title}`,
        },
    });
    const badge = createElement('div', {
        classList: [
            'project-card-badge-container',
            type === 'react' ? 'project-card-badge-container__react' : '',
        ],
        content: createElement('h3', {
            classList: 'project-card-badge',
            content: capitalizeBadge(type),
        }),
    });
    const titleElement = createElement('h2', {
        content: title,
        classList: 'project-card-title',
    });
    const descriptionElement = createElement('p', {
        content: description,
        classList: 'project-card-description',
    });
    const anchor = createElement('a', {
        content: 'View Project',
        classList: ['project-card-link', 'btn-link'],
        attrs: { href },
    });

    const projectCard = createElement('article', {
        content: [imgElement, badge, titleElement, descriptionElement, anchor],
        classList: 'project-card',
    });

    return projectCard;

    function capitalizeBadge(badge) {
        let words = badge.split('_');
        words = words.map((word) => capitalize(word));
        return words.join(' ');
    }
}

function createElement(tag, { content, classList, attrs } = {}) {
    if(!tag || typeof tag !== 'string') {
        return null;
    }
    const element = document.createElement(tag);
    if (content) {
        if(Array.isArray(content)) {
            element.append(...content);
        }
        else {
            element.append(content);
        }
    }
    if (classList) {
        if (Array.isArray(classList)) {
            element.classList.add(...classList);
        } else if (typeof classList === 'string') {
            element.classList.add(classList);
        }
    }
    if (attrs) {
        for (key in attrs) {
            element[key] = attrs[key];
        }
    }
    return element;
}

function capitalize(text) {
    if (typeof text !== 'string') {
        return '';
    }
    if(text.length === 1) {
        return text;
    }
    return text[0].toUpperCase() + text.slice(1);
}
