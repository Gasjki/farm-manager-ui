<?php

declare(strict_types=1);

namespace App\AcmeDomain\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class NotFoundController extends AbstractController
{
    #[Route('/not-found', name: 'not_found', methods: ['GET'])]
    public function index(): Response
    {
        return $this->render('AcmeDomain/not-found/index.html.twig', [], new Response('', 404));
    }
}

